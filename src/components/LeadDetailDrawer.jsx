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
      <div style={{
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
                Intent Fit: <AnimatedNumber value={`${lead.intentScore}%`} />
              </span>
              <ProgressBar value={lead.intentScore} height="6px" style={{ flex: 1, maxWidth: '160px' }} />
            </div>
            <button onClick={onClose} className="btn btn-ghost" style={{ width: '36px', height: '36px', padding: 0 }}>
              <X size={20} />
            </button>
          </div>

          {/* Client Profile Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
            <div style={{ position: 'relative', flexShrink: 0 }} title="🟢 Available">
              <img
                src={lead.avatar}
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
          <div style={{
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
                <Sparkles size={14} className="pulse-ai" /> 🎯 AI Recommendation
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="badge badge-accent" style={{ fontSize: '10px' }}>🤖 AI Generated</span>
                <AIConfidenceRing value={96.4} size={18} strokeWidth={2.5} />
                <button
                  onClick={() => setIsWhyOpen(true)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#3B82F6',
                    fontSize: '11px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    textDecoration: 'underline',
                    padding: 0
                  }}
                >
                  Why?
                </button>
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
              Matched Inventory ({lead.matchedProperties.length})
            </button>
          </div>

          {/* Tab Content 1: Timeline */}
          {activeTab === 'timeline' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {lead.timeline.map((item) => (
                <div key={item.id} style={{ display: 'flex', gap: 'var(--space-3)', paddingBottom: 'var(--space-4)', borderBottom: '1px solid var(--border-light)' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--accent-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent)'
                  }}>
                    <Clock size={16} />
                  </div>
                  <div>
                    <div style={{ fontSize: '12px', color: 'var(--text-subtle)' }}>{item.time}</div>
                    <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-main)', marginTop: '2px' }}>{item.text}</div>
                  </div>
                </div>
              ))}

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
              {lead.matchedProperties.map((prop, idx) => (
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
                      🛏 {prop.beds} Beds
                    </span>
                    <span>•</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', fontWeight: 600, color: 'var(--text-main)' }}>
                      🛁 {prop.baths} Baths
                    </span>
                    <span>•</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', fontWeight: 600, color: 'var(--text-main)' }}>
                      📐 {prop.sqft}
                    </span>
                  </div>
                  <button onClick={onOpenQuickActions} className="btn btn-secondary" style={{ width: '100%', height: '34px', fontSize: '12px' }}>
                    <Sparkles size={14} style={{ color: 'var(--accent)' }} />
                    Send Digital Brochure to {lead.name.split(' ')[0]}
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
