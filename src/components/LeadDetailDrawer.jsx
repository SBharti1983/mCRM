import React, { useState } from 'react';
import { X, Phone, MessageSquare, Calendar, FileText, Sparkles, MapPin, Building, Clock, Plus } from 'lucide-react';
import { AnimatedNumber } from './AnimatedNumber';
import { ProgressBar } from './ProgressBar';
import { AIConfidenceRing } from './AgentDashboard';
import { WhyAiExplanationModal } from './WhyAiExplanationModal';

export function LeadDetailDrawer({ lead, onClose, onOpenQuickActions }) {
  const [activeTab, setActiveTab] = useState('timeline');
  const [newNote, setNewNote] = useState('');
  const [isWhyOpen, setIsWhyOpen] = useState(false);

  if (!lead) return null;

  const intentScore = lead.intentScore ?? lead.aiScore ?? 92;
  const matchedProps = lead.matchedProperties || lead.suggestedProperties || [];
  const timelineItems = lead.timeline || [];

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.5)',
      backdropFilter: 'blur(4px)',
      zIndex: 100,
      display: 'flex',
      justifyContent: 'flex-end',
      animation: 'fadeIn 0.2s ease'
    }}>
      <div className="lead-drawer-panel" style={{
        width: '560px',
        height: '100vh',
        backgroundColor: 'var(--surface-card)',
        borderLeft: '1px solid var(--border)',
        boxShadow: '-10px 0 40px rgba(0, 0, 0, 0.2)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 'var(--space-6)',
        overflowY: 'auto'
      }}>
        <div>
          {/* Drawer Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-6)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, paddingRight: '12px' }}>
              <span className="badge badge-success" style={{ fontWeight: 700 }}>
                Intent Fit: <AnimatedNumber value={`${intentScore}%`} />
              </span>
              <ProgressBar value={intentScore} height="6px" style={{ flex: 1, maxWidth: '160px' }} />
            </div>
            <button onClick={onClose} className="btn btn-ghost" style={{ width: '36px', height: '36px', padding: 0 }}>
              <X size={20} />
            </button>
          </div>

          {/* Client Profile Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
            <div style={{ position: 'relative', flexShrink: 0 }} title="🟢 Available">
              <img
                src={lead.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                alt={lead.name}
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '3px solid #10B981',
                  boxShadow: '0 0 16px rgba(16, 185, 129, 0.4)'
                }}
              />
              <span style={{
                position: 'absolute',
                bottom: '2px',
                right: '2px',
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                backgroundColor: '#10B981',
                border: '3px solid var(--surface-card)',
                boxShadow: '0 2px 6px rgba(0,0,0,0.4)'
              }} />
            </div>
            <div>
              <h2 className="section-title">{lead.name}</h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>
                <MapPin size={14} />
                <span>{lead.location}</span>
                <span>•</span>
                <span>{lead.email}</span>
              </div>
              <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--accent)', marginTop: '4px' }}>
                Budget: {lead.budget}
              </div>
            </div>
          </div>

          {/* 1-TAP QUICK ACTIONS BAR */}
          <div className="lead-drawer-actions" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 'var(--space-3)',
            marginBottom: 'var(--space-6)',
            padding: 'var(--space-4)',
            backgroundColor: 'var(--surface)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border)'
          }}>
            <button onClick={onOpenQuickActions} className="btn btn-primary" style={{ height: '40px', padding: 0, fontSize: '12px' }}>
              <Phone size={14} />
              Call
            </button>
            <button onClick={onOpenQuickActions} className="btn btn-secondary" style={{ height: '40px', padding: 0, fontSize: '12px' }}>
              <MessageSquare size={14} style={{ color: 'var(--success)' }} />
              WhatsApp
            </button>
            <button onClick={onOpenQuickActions} className="btn btn-secondary" style={{ height: '40px', padding: 0, fontSize: '12px' }}>
              <Calendar size={14} style={{ color: 'var(--accent)' }} />
              Visit
            </button>
            <button onClick={onOpenQuickActions} className="btn btn-secondary" style={{ height: '40px', padding: 0, fontSize: '12px' }}>
              <FileText size={14} />
              Note
            </button>
          </div>

          {/* AI Follow-up Suggestion & Email Pitch Generator */}
          <div style={{
            padding: '14px',
            backgroundColor: 'var(--surface)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid rgba(37, 99, 235, 0.3)',
            marginBottom: 'var(--space-5)',
            boxShadow: '0 4px 15px rgba(37, 99, 235, 0.08)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Sparkles size={14} className="sparkle-periodic" /> 🎯 AI Recommendation
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="badge badge-accent" style={{ fontSize: '10px' }}>🤖 AI Generated</span>
                <AIConfidenceRing value={96.4} size={18} strokeWidth={2.5} />
                <div className="ai-tooltip-container">
                  <button
                    onClick={() => setIsWhyOpen(true)}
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
                      gap: '4px'
                    }}
                  >
                    <span>✨</span>
                    <span>View AI Reason</span>
                  </button>

                  <div className="ai-tooltip-popup" style={{
                    position: 'absolute',
                    bottom: 'calc(100% + 8px)',
                    right: 0,
                    width: '220px',
                    padding: '12px 14px',
                    backgroundColor: '#0F172A',
                    color: '#F8FAFC',
                    borderRadius: '10px',
                    border: '1px solid rgba(37, 99, 235, 0.4)',
                    boxShadow: '0 12px 30px rgba(0, 0, 0, 0.45)',
                    fontSize: '11.5px',
                    lineHeight: 1.4,
                    zIndex: 9999,
                    pointerEvents: 'none',
                    opacity: 0,
                    visibility: 'hidden',
                    transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}>
                    <div style={{ fontWeight: 700, color: '#60A5FA', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span>🤖</span> AI matched this buyer because:
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', color: '#CBD5E1', fontSize: '11px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>• Budget fits property</span>
                        <span style={{ color: '#10B981', fontWeight: 800 }}>+32%</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>• Preferred location</span>
                        <span style={{ color: '#10B981', fontWeight: 800 }}>+28%</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>• Similar past inquiries</span>
                        <span style={{ color: '#10B981', fontWeight: 800 }}>+18%</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>• Recent activity</span>
                        <span style={{ color: '#10B981', fontWeight: 800 }}>+16%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-main)', margin: '4px 0 10px 0', lineHeight: 1.4 }}>
              Client viewed <strong>Sky Penthouse 12A</strong> 3 times yesterday. Send WhatsApp video tour of the private pool suite.
            </p>
            <button
              onClick={onOpenQuickActions}
              className="btn btn-primary"
              style={{ width: '100%', height: '36px', fontSize: '13px' }}
            >
              <Sparkles size={14} /> Generate & Send AI Pitch
            </button>
          </div>

          {/* Tab Navigation */}
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', marginBottom: 'var(--space-5)' }}>
            <button
              onClick={() => setActiveTab('timeline')}
              style={{
                padding: '10px 16px',
                fontSize: '14px',
                fontWeight: activeTab === 'timeline' ? 600 : 500,
                color: activeTab === 'timeline' ? 'var(--accent)' : 'var(--text-muted)',
                borderBottom: activeTab === 'timeline' ? '2px solid var(--accent)' : 'none',
                background: 'none',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Activity Timeline
            </button>
            <button
              onClick={() => setActiveTab('properties')}
              style={{
                padding: '10px 16px',
                fontSize: '14px',
                fontWeight: activeTab === 'properties' ? 600 : 500,
                color: activeTab === 'properties' ? 'var(--accent)' : 'var(--text-muted)',
                borderBottom: activeTab === 'properties' ? '2px solid var(--accent)' : 'none',
                background: 'none',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Matched Inventory ({matchedProps.length})
            </button>
          </div>

          {/* Tab Content 1: Timeline with Semantic Icons & Visual Tags */}
          {activeTab === 'timeline' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {timelineItems.map((item, idx) => {
                const text = (item.text || '').toLowerCase();
                let icon = Clock;
                let emoji = '⏱️';
                let color = '#2563EB';
                let bg = '#EFF6FF';
                let border = '#BFDBFE';
                let badgeLabel = 'Activity';

                if (text.includes('proposal') || text.includes('brochure') || text.includes('pdf')) {
                  icon = FileText; emoji = '📄'; color = '#2563EB'; bg = '#EFF6FF'; border = '#BFDBFE'; badgeLabel = 'Proposal Viewed';
                } else if (text.includes('property') || text.includes('penthouse') || text.includes('villa') || text.includes('page')) {
                  icon = Building; emoji = '🏠'; color = '#7C3AED'; bg = '#F5F3FF'; border = '#DDD6FE'; badgeLabel = 'Property Viewed';
                } else if (text.includes('call') || text.includes('agent called') || text.includes('phone')) {
                  icon = Phone; emoji = '📞'; color = '#059669'; bg = '#ECFDF5'; border = '#A7F3D0'; badgeLabel = 'Call Completed';
                } else if (text.includes('whatsapp') || text.includes('chat') || text.includes('responded')) {
                  icon = MessageSquare; emoji = '💬'; color = '#10B981'; bg = '#DCFCE7'; border = '#86EFAC'; badgeLabel = 'WhatsApp Sent';
                } else if (text.includes('ai') || text.includes('email') || text.includes('generated')) {
                  icon = Sparkles; emoji = '🤖'; color = '#6366F1'; bg = '#EEF2FF'; border = '#C7D2FE'; badgeLabel = 'AI Email Sent';
                } else if (text.includes('tour') || text.includes('viewing') || text.includes('visit') || text.includes('schedule')) {
                  icon = Calendar; emoji = '📅'; color = '#D97706'; bg = '#FEF3C7'; border = '#FDE68A'; badgeLabel = 'Tour Booked';
                }

                const EventIcon = item.icon || icon;

                return (
                  <div key={item.id || idx} style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    backgroundColor: 'var(--surface-hover, #F8FAFC)',
                    border: '1px solid var(--border)',
                    transition: 'all 0.15s ease'
                  }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      backgroundColor: bg,
                      border: `1px solid ${border}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: color,
                      fontSize: '14px',
                      flexShrink: 0,
                      marginTop: '2px'
                    }}>
                      <EventIcon size={16} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                        <span style={{
                          fontSize: '10px',
                          fontWeight: 700,
                          padding: '1px 7px',
                          borderRadius: '4px',
                          backgroundColor: bg,
                          color: color,
                          border: `1px solid ${border}`
                        }}>
                          {emoji} {badgeLabel}
                        </span>
                        <span style={{ fontSize: '10.5px', fontWeight: 600, color: 'var(--text-muted)' }}>{item.time}</span>
                      </div>
                      <div style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--text-main)', marginTop: '4px', lineHeight: '1.4' }}>
                        {item.text}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Add Quick Note Form */}
              <div style={{ marginTop: 'var(--space-4)' }}>
                <label className="caption-text" style={{ display: 'block', marginBottom: '6px' }}>LOG AGENT FIELD OBSERVATION</label>
                <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="Type client feedback or voice note..."
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    style={{ flex: 1 }}
                  />
                  <button className="btn btn-primary">
                    <Plus size={16} /> Save
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Tab Content 2: Matched Properties */}
          {activeTab === 'properties' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {matchedProps.map((prop, idx) => (
                <div key={idx} style={{
                  padding: 'var(--space-4)',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <h4 style={{ fontWeight: 600, fontSize: '15px' }}>{prop.name}</h4>
                    <span style={{ fontWeight: 700, color: 'var(--accent)' }}>{prop.price}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px', flexWrap: 'wrap' }}>
                    <span>{prop.location}</span>
                    <span>•</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', fontWeight: 600, color: 'var(--text-main)' }}>
                      🛏 {prop.beds || prop.specs?.split('•')[0] || '4'}
                    </span>
                    <span>•</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', fontWeight: 600, color: 'var(--text-main)' }}>
                      🛁 {prop.baths || prop.specs?.split('•')[1] || '4'}
                    </span>
                    <span>•</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', fontWeight: 600, color: 'var(--text-main)' }}>
                      📐 {prop.sqft || prop.specs?.split('•')[2] || '4,500 sqft'}
                    </span>
                  </div>
                  <button onClick={onOpenQuickActions} className="btn btn-secondary" style={{ width: '100%', height: '34px', fontSize: '12px' }}>
                    <Sparkles size={14} style={{ color: 'var(--accent)' }} />
                    Send Digital Brochure to {lead.name ? lead.name.split(' ')[0] : 'Client'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div style={{ paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border)' }}>
          <button onClick={onClose} className="btn btn-secondary" style={{ width: '100%' }}>
            Close Inspection Drawer
          </button>
        </div>
      </div>

      {/* Why AI Recommendation & Confidence Explanation Modal */}
      <WhyAiExplanationModal
        isOpen={isWhyOpen}
        onClose={() => setIsWhyOpen(false)}
        lead={lead}
      />
    </div>
  );
}
