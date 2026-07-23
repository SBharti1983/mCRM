import { useState } from 'react';
import { Sparkles, Phone, MessageSquare, Calendar, ChevronRight, TrendingUp, CheckCircle, Flame, Trophy, Activity, Building, Plus, Mic, Bot, Users, DollarSign, Zap, BarChart3, HelpCircle, FileText } from 'lucide-react';
import { AnimatedNumber } from './AnimatedNumber';
import { ProgressBar } from './ProgressBar';
import { SparklineChart } from './SparklineChart';
import { WhyAiExplanationModal } from './WhyAiExplanationModal';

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

export function AgentDashboard({ kpis, leads, selectedLead, onSelectLead, onOpenQuickActions, onOpenVoiceNotes }) {
  const [explainLead, setExplainLead] = useState(null);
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Personalized Executive Screen Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-4)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div>
            <h1 className="page-title" style={{ fontSize: '32px', fontWeight: 700, letterSpacing: '-0.025em' }}>
              Good Morning, Rohan <span style={{ fontSize: '26px' }}>👋</span>
            </h1>
            <p className="secondary-text" style={{ marginTop: '4px', fontSize: '14px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>12 buyers need attention today.</span>
              <span style={{ color: 'var(--text-subtle)' }}>•</span>
              <span className="badge badge-accent" style={{ fontSize: '11px', fontWeight: 700, padding: '2px 8px' }}>
                ⚡ AI Priority Dispatch
              </span>
            </p>
          </div>

          {/* Potential Revenue KPI Card Badge */}
          <div className="card-hover" style={{
            padding: '8px 16px',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--surface-card)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            boxShadow: '0 6px 20px -4px rgba(16, 185, 129, 0.15)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '9px',
              backgroundColor: 'rgba(16, 185, 129, 0.14)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#10B981'
            }}>
              <DollarSign size={18} />
            </div>
            <div>
              <div style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Potential Revenue
              </div>
              <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em' }}>
                $28.4M
              </div>
            </div>
          </div>
        </div>

        {/* Page Actions: + Add Lead & 🎯 AI Recommendation */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <button
            onClick={onOpenQuickActions}
            className="btn btn-secondary"
            style={{ height: 'var(--button-height)', padding: '0 var(--space-5)', fontSize: 'var(--text-base)' }}
          >
            <Plus size={18} />
            Add Lead
          </button>

          <button
            onClick={() => onSelectLead(leads[0])}
            className="btn btn-primary"
            style={{
              height: 'var(--button-height)',
              padding: '0 var(--space-6)',
              fontSize: 'var(--text-base)',
              background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
              boxShadow: '0 4px 20px rgba(37, 99, 235, 0.4)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            <Sparkles size={20} className="pulse-ai" />
            <span>🎯 AI Recommendation</span>
          </button>
        </div>
      </div>

      {/* Upgraded Context-Rich AI Daily Briefing Banner */}
      <div style={{
        padding: '22px 24px',
        backgroundColor: 'var(--surface-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid rgba(37, 99, 235, 0.25)',
        background: 'linear-gradient(135deg, var(--surface-card) 0%, rgba(37, 99, 235, 0.06) 100%)',
        boxShadow: '0 12px 35px -8px rgba(0, 0, 0, 0.4)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Header Row: Title & Action Triggers */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', gap: '16px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 6px 20px rgba(37, 99, 235, 0.45)',
              flexShrink: 0
            }}>
              <Sparkles size={22} className="pulse-ai" />
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
                  ⭐ AI Daily Briefing
                </h3>
                <span className="badge badge-success" style={{ fontSize: '11px', fontWeight: 700 }}>● Today's Focus</span>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: '2px 0 0 0' }}>
                3 high-priority client actions scheduled to maximize deal velocity today.
              </p>
            </div>
          </div>

          {/* Action Trigger Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <button
              onClick={() => onSelectLead(leads[0])}
              className="btn btn-primary"
              style={{ height: '36px', padding: '0 14px', fontSize: '12px', borderRadius: 'var(--radius-md)', fontWeight: 600 }}
            >
              <Sparkles size={15} />
              View Plan
            </button>

            <button
              onClick={onOpenQuickActions}
              className="btn btn-secondary"
              style={{ height: '36px', padding: '0 14px', fontSize: '12px', borderRadius: 'var(--radius-md)' }}
            >
              <CheckCircle size={15} style={{ color: 'var(--success)' }} />
              Mark Complete
            </button>

            <button
              onClick={onOpenVoiceNotes || onOpenQuickActions}
              className="btn btn-secondary"
              style={{ height: '36px', padding: '0 12px', fontSize: '12px', gap: '6px' }}
              title="1-Click AI Site Visit Voice Note Recorder"
            >
              <Mic size={15} style={{ color: 'var(--accent)' }} />
              <span>Voice Notes</span>
            </button>

            <button
              onClick={() => onSelectLead(leads[0])}
              className="btn btn-primary"
              style={{ height: '36px', padding: '0 14px', fontSize: '12px', gap: '6px', background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)' }}
              title="Generate AI Email Pitch"
            >
              <Bot size={15} />
              <span>AI Email Copilot</span>
            </button>
          </div>
        </div>

        {/* Context-Rich Task Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '12px'
        }}>
          {/* Task 1: Phone Call */}
          <div
            onClick={() => onSelectLead(leads[0])}
            className="card-hover"
            style={{
              padding: '12px 16px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--surface-card)',
              border: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              cursor: 'pointer',
              boxShadow: 'var(--shadow)'
            }}
          >
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              backgroundColor: 'rgba(37, 99, 235, 0.14)',
              color: '#3B82F6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <Phone size={18} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: '13.5px', color: 'var(--text-main)', marginBottom: '3px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                📞 Call Aarav Mehta
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-subtle)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontWeight: 700, color: '#EF4444' }}>High Priority</span>
                <span>•</span>
                <span>9:00 AM</span>
              </div>
            </div>
          </div>

          {/* Task 2: Digital Brochure */}
          <div
            onClick={() => onSelectLead(leads[1])}
            className="card-hover"
            style={{
              padding: '12px 16px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--surface-card)',
              border: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              cursor: 'pointer',
              boxShadow: 'var(--shadow)'
            }}
          >
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              backgroundColor: 'rgba(16, 185, 129, 0.14)',
              color: '#10B981',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <FileText size={18} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: '13.5px', color: 'var(--text-main)', marginBottom: '3px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                📄 Send brochure to Priya Sharma
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-subtle)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontWeight: 700, color: '#F59E0B' }}>Action Required</span>
                <span>•</span>
                <span>Before 11:00 AM</span>
              </div>
            </div>
          </div>

          {/* Task 3: Site Visit Follow-up */}
          <div
            onClick={() => onSelectLead(leads[2])}
            className="card-hover"
            style={{
              padding: '12px 16px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--surface-card)',
              border: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              cursor: 'pointer',
              boxShadow: 'var(--shadow)'
            }}
          >
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              backgroundColor: 'rgba(139, 92, 246, 0.14)',
              color: '#8B5CF6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <Building size={18} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: '13.5px', color: 'var(--text-main)', marginBottom: '3px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                🏡 Follow up after Rohan's site visit
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-subtle)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontWeight: 700, color: '#3B82F6' }}>Pali Hill Duplex</span>
                <span>•</span>
                <span>Due Today</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Cohesive Surface KPI Cards with Mini Sparkline Charts */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 'var(--space-5)'
      }}>
        {kpis.map((kpi, idx) => {
          const isHero = idx === 0;
          return (
            <div
              key={kpi.id}
              className="card-hover"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid rgba(255, 255, 255, 0.03)',
                boxShadow: isHero ? '0 12px 35px -8px rgba(0, 0, 0, 0.5)' : '0 8px 25px -5px rgba(0, 0, 0, 0.3)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '138px',
                padding: '18px 20px',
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

                {/* Animated SVG Sparkline Area Chart */}
                <div style={{ display: 'flex', alignItems: 'center', paddingLeft: '8px' }}>
                  <SparklineChart data={kpi.sparkline} width={76} height={28} color="var(--accent)" />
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

      {/* 12-Column Grid Layout: 7-Col Hot Leads Table | 5-Col AI Assistant Panel */}
      <div style={{ display: 'grid', gridTemplateColumns: '7fr 5fr', gap: 'var(--space-6)' }}>
        
        {/* Left Column: Recent Hot Leads (56px row height table) */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-5)' }}>
            <div>
              <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <Flame size={20} style={{ color: 'var(--accent)' }} />
                High-Intent Buyers (Requires Follow-up)
              </h2>
              <p className="secondary-text">Click any lead row to open full timeline & 1-tap actions.</p>
            </div>
            <span className="badge badge-accent">4 Active</span>
          </div>

          {/* Pixel-Perfect CSS Grid Header & Buyer Row Architecture */}
          <div style={{ overflowX: 'auto', width: '100%' }}>
            <div style={{ minWidth: '820px' }}>
              {/* Table Header Bar */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(250px, 2fr) minmax(150px, 1fr) minmax(170px, 1.2fr) minmax(150px, 1fr) 90px',
                padding: '12px 16px',
                borderBottom: '1px solid var(--border)',
                fontSize: '11px',
                fontWeight: 700,
                color: 'var(--text-subtle)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                backgroundColor: 'var(--surface-subtle, rgba(255,255,255,0.02))'
              }}>
                <div>LEAD & PROPERTY</div>
                <div>AI MATCH</div>
                <div>NEXT MEETING</div>
                <div>NEXT ACTION</div>
                <div style={{ textAlign: 'right' }}>ACTION</div>
              </div>

              {/* Lead Rows Container */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {leads.map((lead) => {
                  const isSelected = selectedLead?.id === lead.id;
                  return (
                    <div
                      key={lead.id}
                      onClick={() => onSelectLead(lead)}
                      className={`card-hover ${isSelected ? 'selected-row' : ''}`}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'minmax(250px, 2fr) minmax(150px, 1fr) minmax(170px, 1.2fr) minmax(150px, 1fr) 90px',
                        alignItems: 'center',
                        padding: '18px 20px',
                        borderBottom: '1px solid var(--border-light)',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      {/* Col 1: Lead & Property (Avatar, Name, Company, Property) */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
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
                              width: '40px',
                              height: '40px',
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
                          <div style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '5px' }}>
                            <span>🏢</span>
                            <span>{lead.company || lead.location}</span>
                          </div>
                          <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '5px' }}>
                            <span>🏡</span>
                            <span>{lead.id === '1' || lead.id === 1 ? 'Sky Villa Penthouse' : lead.id === '2' || lead.id === 2 ? 'Miami Oceanfront Villa' : 'Tribeca High Loft'}</span>
                          </div>
                        </div>
                      </div>

                      {/* Col 2: Match (AI Match score & Why?) */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span className="badge badge-success" style={{ fontWeight: 700, fontSize: '11px', padding: '3px 8px', width: 'fit-content' }}>
                          AI Match <AnimatedNumber value={`${lead.intentScore}%`} /> (High)
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setExplainLead(lead);
                          }}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#3B82F6',
                            fontSize: '11px',
                            fontWeight: 700,
                            cursor: 'pointer',
                            textDecoration: 'underline',
                            padding: 0,
                            textAlign: 'left'
                          }}
                          title="Click to view why AI matched this lead"
                        >
                          Why?
                        </button>
                      </div>

                      {/* Col 3: Meeting */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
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
                      <div style={{ textAlign: 'right', position: 'relative' }}>
                        {/* Default View Link */}
                        <div className="default-action-btn" style={{ display: 'flex', justifyContent: 'flex-end' }}>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectLead(lead);
                            }}
                            className="btn btn-ghost"
                            style={{ height: '32px', padding: '0 8px', fontSize: '12px', gap: '4px', fontWeight: 600 }}
                          >
                            View <ChevronRight size={15} />
                          </button>
                        </div>

                        {/* Hover 1-Tap Quick Action Toolbar (📞 Call | 💬 WhatsApp | 📅 Schedule | 🎤 Note) */}
                        <div className="hover-action-toolbar">
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '3px',
                            backgroundColor: 'var(--surface-card)',
                            border: '1px solid var(--border)',
                            borderRadius: 'var(--radius-md)',
                            padding: '3px 5px',
                            boxShadow: '0 6px 20px rgba(0,0,0,0.3)'
                          }}>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onOpenQuickActions();
                              }}
                              className="btn btn-ghost card-hover"
                              style={{ width: '28px', height: '28px', padding: 0, color: '#10B981' }}
                              title="📞 Call Lead"
                            >
                              <Phone size={14} />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onOpenQuickActions();
                              }}
                              className="btn btn-ghost card-hover"
                              style={{ width: '28px', height: '28px', padding: 0, color: '#3B82F6' }}
                              title="💬 Send WhatsApp Pitch"
                            >
                              <MessageSquare size={14} />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onOpenQuickActions();
                              }}
                              className="btn btn-ghost card-hover"
                              style={{ width: '28px', height: '28px', padding: 0, color: '#8B5CF6' }}
                              title="📅 Schedule Site Viewing"
                            >
                              <Calendar size={14} />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                if (onOpenVoiceNotes) onOpenVoiceNotes();
                              }}
                              className="btn btn-ghost card-hover"
                              style={{ width: '28px', height: '28px', padding: 0, color: '#EF4444' }}
                              title="🎤 Record AI Voice Note"
                            >
                              <Mic size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Flagship AI Deal Matchmaker Signature Panel */}
        <div key={selectedLead?.id || 'default'} className="card animate-property-update" style={{
          backgroundColor: 'var(--surface-card)',
          background: 'linear-gradient(145deg, rgba(37, 99, 235, 0.03) 0%, var(--surface-card) 100%)',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden',
          padding: '24px'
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
            pointerEvents: 'none'
          }}></div>

          <div style={{ position: 'relative', zIndex: 2 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 6px 20px rgba(37, 99, 235, 0.45)'
                }}>
                  <Sparkles size={22} className="pulse-ai" />
                </div>
                <div>
                  <h3 className="card-title" style={{ fontSize: '18px', color: 'var(--text-main)', fontWeight: 600 }}>AI Deal Matchmaker</h3>
                  <span className="caption-text" style={{ color: 'var(--accent)', fontWeight: 600 }}>Instant Buyer-to-Listing Pairing</span>
                </div>
              </div>
              <span className="badge badge-success" style={{ fontWeight: 700, fontSize: '10px', padding: '3px 10px' }}>
                ● RADAR LIVE
              </span>
            </div>

            {/* Signature Property Match Card with Hover Zoom */}
            <div style={{
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              overflow: 'hidden',
              marginBottom: '20px',
              boxShadow: '0 12px 35px rgba(0, 0, 0, 0.35)'
            }}>
              {/* 200px Hero Listing Thumbnail Image with Smooth Hover Zoom */}
              <div style={{ position: 'relative', height: '200px', overflow: 'hidden', cursor: 'pointer' }}>
                <img
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80"
                  alt="Sky Villa Penthouse"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                  className="card-hover-image"
                />
                <div style={{
                  position: 'absolute',
                  top: '14px',
                  left: '14px',
                  backgroundColor: 'rgba(15, 23, 42, 0.88)',
                  backdropFilter: 'blur(8px)',
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: '#16A34A',
                  border: '1px solid rgba(22, 163, 74, 0.3)',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.4)'
                }}>
                  94% AI MATCH ★★★★★
                </div>
                <div style={{
                  position: 'absolute',
                  bottom: '14px',
                  right: '14px',
                  backgroundColor: 'var(--accent)',
                  color: '#FFFFFF',
                  padding: '6px 16px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '16px',
                  fontWeight: 700,
                  boxShadow: '0 6px 18px rgba(37, 99, 235, 0.5)'
                }}>
                  $5,250,000
                </div>
              </div>

              {/* Rich Listing Metadata with Generous Breathing Room */}
              <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <h4 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-main)' }}>
                    🏡 Sky Villa Penthouse 12A
                  </h4>
                  <span className="badge badge-accent" style={{ fontSize: '11px', fontWeight: 600 }}>6.8% Cap Rate</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px', color: 'var(--text-subtle)', margin: '6px 0 12px 0', flexWrap: 'wrap' }}>
                  <span>Beverly Hills Crest</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 600, color: 'var(--text-main)' }}>
                    🛏 4 Beds
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 600, color: 'var(--text-main)' }}>
                    🛁 5.5 Baths
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 600, color: 'var(--text-main)' }}>
                    📐 6,200 sqft
                  </span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '18px', lineHeight: 1.45 }}>
                  Matched with <strong>Rohan Verma</strong> ($4.5M–$6.0M budget, wants private pool & high ceilings).
                </p>

                <button
                  onClick={onOpenQuickActions}
                  className="btn btn-primary"
                  style={{ width: '100%', height: '44px', fontSize: '14px', borderRadius: 'var(--radius-md)', fontWeight: 600 }}
                >
                  <MessageSquare size={16} />
                  Send WhatsApp Pitch & Video Tour
                </button>
              </div>
            </div>

            {/* Quick Action Buttons list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              <div className="caption-text" style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.05em' }}>ONE-TAP AGENT SHORTCUTS</div>
              <button
                onClick={onOpenQuickActions}
                className="btn card-hover"
                style={{
                  justify: 'flex-start',
                  height: '42px',
                  backgroundColor: 'var(--surface-card)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-main)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0 14px',
                  gap: '10px',
                  boxShadow: 'var(--shadow)'
                }}
              >
                <Phone size={16} style={{ color: 'var(--accent)' }} />
                <span style={{ fontWeight: 600, fontSize: '13px' }}>Call Top Prospect (Rohan Verma)</span>
              </button>
              <button
                onClick={onOpenQuickActions}
                className="btn card-hover"
                style={{
                  justify: 'flex-start',
                  height: '42px',
                  backgroundColor: 'var(--surface-card)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-main)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0 14px',
                  gap: '10px',
                  boxShadow: 'var(--shadow)'
                }}
              >
                <Calendar size={16} style={{ color: 'var(--success)' }} />
                <span style={{ fontWeight: 600, fontSize: '13px' }}>Schedule Penthouse Site Viewing</span>
              </button>
            </div>

            {/* Team Performance Leaderboard */}
            <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px dashed var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Trophy size={16} style={{ color: 'var(--accent)' }} />
                  Team Performance Leaderboard
                </h4>
                <span className="caption-text">Q3 VOLUME</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {/* Rank 1: Alex */}
                <div className="card-hover" style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  backgroundColor: 'var(--surface-card)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--accent)', width: '16px' }}>#1</span>
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                      alt="Alex"
                      style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }}
                    />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '13px', color: 'var(--text-main)' }}>Alex Wright</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>14 Closed Deals</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-main)' }}>$8.2M</div>
                </div>

                {/* Rank 2: Sophia */}
                <div className="card-hover" style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  backgroundColor: 'var(--surface-card)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: '#94A3B8', width: '16px' }}>#2</span>
                    <img
                      src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80"
                      alt="Sophia"
                      style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }}
                    />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '13px', color: 'var(--text-main)' }}>Sophia Laurent</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>9 Closed Deals</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-main)' }}>$6.1M</div>
                </div>
              </div>
            </div>

            {/* AI Real-time Detection & Action Timeline Feed */}
            <div style={{ marginTop: 'var(--space-6)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-light)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-3)' }}>
                <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Sparkles size={16} className="pulse-ai" style={{ color: 'var(--accent)' }} />
                  ⚡ AI Timeline & Realtime Signals
                </h4>
                <span className="badge badge-success" style={{ fontSize: '10px', fontWeight: 700 }}>● Live Stream</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {/* AI Detection Event 1 (User's Feature Idea!) */}
                <div className="card-hover" style={{
                  padding: '12px 14px',
                  backgroundColor: 'rgba(37, 99, 235, 0.05)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid rgba(37, 99, 235, 0.25)',
                  boxShadow: 'var(--shadow)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, color: 'var(--accent)' }}>
                      <Sparkles size={13} className="pulse-ai" />
                      <span>AI Detection Signal</span>
                    </div>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-subtle)' }}>9:00 AM</span>
                  </div>

                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-main)', lineHeight: 1.3 }}>
                    AI detected buyer opened brochure 4 times.
                  </div>

                  <div style={{
                    padding: '8px 10px',
                    backgroundColor: 'var(--surface-card)',
                    borderRadius: '6px',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    fontSize: '12px'
                  }}>
                    <span style={{ color: '#F59E0B', fontWeight: 700, fontSize: '11.5px' }}>
                      💡 Recommended action: Call within 30 minutes
                    </span>
                    <button
                      onClick={onOpenQuickActions}
                      className="btn btn-primary"
                      style={{ height: '26px', fontSize: '11px', padding: '0 8px', gap: '4px', flexShrink: 0 }}
                    >
                      <Phone size={12} /> Call Now
                    </button>
                  </div>
                </div>

                {/* AI Detection Event 2 */}
                <div className="card-hover" style={{
                  padding: '12px 14px',
                  backgroundColor: 'var(--surface-card)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, color: '#10B981' }}>
                      <CheckCircle size={13} />
                      <span>Buyer Site Tour Completed</span>
                    </div>
                    <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-subtle)' }}>8:15 AM</span>
                  </div>

                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-main)', lineHeight: 1.3 }}>
                    Marcus Chen completed site tour of Tribeca High-Ceiling Loft.
                  </div>

                  <div style={{
                    padding: '8px 10px',
                    backgroundColor: 'var(--surface)',
                    borderRadius: '6px',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    fontSize: '12px'
                  }}>
                    <span style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '11.5px' }}>
                      🎯 Recommended: Send financing pitchbook
                    </span>
                    <button
                      onClick={onOpenQuickActions}
                      className="btn btn-secondary"
                      style={{ height: '26px', fontSize: '11px', padding: '0 8px', gap: '4px', flexShrink: 0 }}
                    >
                      <Bot size={12} /> Send Pitch
                    </button>
                  </div>
                </div>

                {/* Zenexa AI Status Summary Card (Placed right after Buyer Site Tour Completed) */}
                <div style={{
                  padding: '14px 16px',
                  backgroundColor: 'var(--surface-card)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Sparkles size={16} className="pulse-ai" style={{ color: 'var(--accent)' }} />
                      <span style={{ fontSize: '13px', fontWeight: 800, color: 'var(--text-main)' }}>🤖 Zenexa AI Status</span>
                    </div>
                    <span className="badge badge-success" style={{ fontSize: '10px', fontWeight: 700, padding: '2px 6px' }}>Live</span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', fontSize: '12px' }}>
                    <div style={{ padding: '8px 10px', borderRadius: '6px', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontWeight: 600 }}>🔥 Hot buyers</span>
                      <span className="sidebar-ai-pill sidebar-ai-pill-red">4</span>
                    </div>
                    <div style={{ padding: '8px 10px', borderRadius: '6px', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontWeight: 600 }}>⚡ Follow-ups</span>
                      <span className="sidebar-ai-pill sidebar-ai-pill-blue">2</span>
                    </div>
                    <div style={{ padding: '8px 10px', borderRadius: '6px', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontWeight: 600 }}>🏡 Matches</span>
                      <span className="sidebar-ai-pill sidebar-ai-pill-green">1</span>
                    </div>
                    <div style={{ padding: '8px 10px', borderRadius: '6px', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontWeight: 600 }}>📍 Site tours completed</span>
                      <span className="sidebar-ai-pill sidebar-ai-pill-green">3</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why AI Recommendation & Confidence Explanation Modal */}
      <WhyAiExplanationModal
        isOpen={!!explainLead}
        onClose={() => setExplainLead(null)}
        lead={explainLead}
      />
    </div>
  );
}
