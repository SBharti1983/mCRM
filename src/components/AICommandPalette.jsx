import React, { useState, useEffect } from 'react';
import { Sparkles, Search, Command, ArrowRight, DollarSign, Mail, AlertTriangle, TrendingUp, Calendar, X, CornerDownLeft, Filter, Users, Building, CheckCircle } from 'lucide-react';

export function AICommandPalette({ isOpen, onClose, onSelectLead, setActiveTab }) {
  const [query, setQuery] = useState('');
  const [aiResponse, setAiResponse] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const suggestedCommands = [
    {
      id: 'closing-this-week',
      title: 'Show deals closing this week',
      category: 'Pipeline Velocity',
      icon: TrendingUp,
      color: '#10B981',
      action: () => {
        setAiResponse({
          title: '⚡ Deals Closing This Week',
          text: '3 high-value deals are scheduled for final contract closing within 7 days:',
          items: [
            { name: 'Ananya Singhania ($7.5M)', stage: 'Closed Won', probability: '98%' },
            { name: 'Priya Sharma ($8.5M)', stage: 'Negotiation', probability: '92%' },
            { name: 'Kabir Malhotra ($4.2M)', stage: 'Closing', probability: '95%' }
          ]
        });
      }
    },
    {
      id: 'leads-at-risk',
      title: 'Find leads at risk (>24h SLA response alert)',
      category: 'AI SLA Warning',
      icon: AlertTriangle,
      color: '#EF4444',
      action: () => {
        setAiResponse({
          title: '⚠️ AI SLA Warning & Risk Analysis',
          text: '2 buyers have become inactive and require immediate touchpoint outreach:',
          items: [
            { name: 'Marcus Chen ($3.8M)', issue: 'No agent reply in 28 hours', risk: 'High' },
            { name: 'Karan Malhotra ($2.8M)', issue: 'Downloaded PDF but no call scheduled', risk: 'Medium' }
          ]
        });
      }
    },
    {
      id: 'summarize-pipeline',
      title: 'Summarize pipeline velocity & revenue forecast',
      category: 'AI Pipeline Summary',
      icon: Sparkles,
      color: '#6366F1',
      action: () => {
        setAiResponse({
          title: '✨ AI Executive Pipeline Summary',
          text: 'Total Active Value: $54.5M across 28 active deals. Projected Q3 Revenue: $18.4M (114% of quota target). 12 site visits scheduled this week.'
        });
      }
    },
    {
      id: 'buyers-5m',
      title: 'Show buyers over $5M budget',
      category: 'AI Buyer Intelligence',
      icon: DollarSign,
      color: '#059669',
      action: () => {
        setAiResponse({
          title: '🤖 AI Buyer Intelligence',
          text: 'Found 4 High-Net-Worth buyers with budgets exceeding $5.0M:',
          items: [
            { name: 'Rohan Verma', budget: '$4.5M - $6.0M', match: '98% Match' },
            { name: 'Sophia Laurent', budget: '$8.0M - $10.0M', match: '96% Match' },
            { name: 'Marcus Chen', budget: '$3.0M - $5.5M', match: '94% Match' }
          ]
        });
      }
    },
    {
      id: 'email-followup',
      title: 'Create follow-up proposal for Rohan Verma',
      category: 'AI Copilot Generator',
      icon: Mail,
      color: '#3B82F6',
      action: () => {
        setAiResponse({
          title: '✉️ AI Generated Email Pitch',
          text: 'Drafted personalized WhatsApp & email tour proposal for Rohan Verma:',
          snippet: 'Hi Rohan, based on your interest in Beverly Hills penthouses, here is an exclusive private walkthrough of Sky Villa 12A ($5.25M).'
        });
      }
    }
  ];

  const filteredCommands = suggestedCommands.filter(c =>
    c.title.toLowerCase().includes(query.toLowerCase()) ||
    c.category.toLowerCase().includes(query.toLowerCase())
  );

  // Global Keyboard Listener for Cmd+K / Ctrl+K and Esc
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open handled by parent or state trigger
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Reset query on open
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setAiResponse(null);
      setSelectedIndex(0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleExecute = (cmd) => {
    cmd.action();
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: '10vh',
        animation: 'fadeIn 0.15s ease-out'
      }}
    >
      <div style={{
        width: '100%',
        maxWidth: '640px',
        backgroundColor: 'var(--surface-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid rgba(99, 102, 241, 0.45)',
        boxShadow: '0 25px 65px -12px rgba(0, 0, 0, 0.7), 0 0 30px rgba(99, 102, 241, 0.25)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Command Search Input Bar */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          backgroundColor: 'var(--surface)'
        }}>
          <Sparkles size={20} className="pulse-ai" style={{ color: '#6366F1' }} />
          <input
            type="text"
            autoFocus
            placeholder="Ask Zenexa AI (e.g. 'Show deals closing this week', 'Find leads at risk')..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setAiResponse(null);
            }}
            style={{
              flex: 1,
              backgroundColor: 'transparent',
              border: 'none',
              outline: 'none',
              fontSize: '15px',
              fontWeight: 600,
              color: 'var(--text-main)'
            }}
          />
          {query && (
            <button
              onClick={() => { setQuery(''); setAiResponse(null); }}
              style={{ background: 'none', border: 'none', color: 'var(--text-subtle)', cursor: 'pointer' }}
            >
              <X size={16} />
            </button>
          )}

          {/* Prominent Close Button X (Primary Touch Target for Mobile) */}
          <button
            onClick={onClose}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              backgroundColor: '#EFF6FF',
              border: '1px solid #BFDBFE',
              color: '#2563EB',
              cursor: 'pointer',
              marginLeft: '4px',
              flexShrink: 0,
              boxShadow: '0 2px 6px rgba(37,99,235,0.15)',
              transition: 'all 0.15s ease'
            }}
            title="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Instant AI Response Card (If Command Executed) */}
        {aiResponse && (
          <div style={{
            padding: '16px 20px',
            backgroundColor: 'rgba(37, 99, 235, 0.08)',
            borderBottom: '1px solid var(--border)',
            animation: 'fadeIn 0.2s ease-out'
          }}>
            <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--accent)', marginBottom: '4px' }}>
              {aiResponse.title}
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-main)', margin: '0 0 10px 0' }}>
              {aiResponse.text}
            </p>

            {aiResponse.items && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {aiResponse.items.map((item, idx) => (
                  <div key={idx} style={{
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--surface-card)',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '12px'
                  }}>
                    <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{item.name}</span>
                    <span className="badge badge-success" style={{ fontSize: '10px' }}>{item.match || item.idle || item.budget}</span>
                  </div>
                ))}
              </div>
            )}

            {aiResponse.snippet && (
              <div style={{
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--surface-card)',
                border: '1px solid var(--border)',
                fontSize: '12px',
                color: 'var(--text-muted)',
                fontStyle: 'italic'
              }}>
                "{aiResponse.snippet}"
              </div>
            )}
          </div>
        )}

        {/* Command Prompts List */}
        <div style={{ maxHeight: '360px', overflowY: 'auto', padding: '8px' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-subtle)', padding: '8px 12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Suggested AI Commands
          </div>

          {filteredCommands.map((cmd, idx) => {
            const Icon = cmd.icon;
            const isSelected = selectedIndex === idx;
            return (
              <div
                key={cmd.id}
                onClick={() => handleExecute(cmd)}
                className="card-hover"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: isSelected ? 'var(--accent-light)' : 'transparent',
                  border: isSelected ? '1px solid rgba(37, 99, 235, 0.25)' : '1px solid transparent',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: cmd.color
                  }}>
                    <Icon size={16} />
                  </div>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-main)' }}>
                      {cmd.title}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--text-subtle)' }}>
                      {cmd.category}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-subtle)' }}>
                  <span style={{ fontSize: '11px', fontWeight: 600 }}>Execute</span>
                  <CornerDownLeft size={13} />
                </div>
              </div>
            );
          })}

          {filteredCommands.length === 0 && (
            <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>
              No matching AI commands found for "{query}". Try typing "buyers", "forecast", or "email".
            </div>
          )}
        </div>

        {/* Footer Navigation Hints */}
        <div style={{
          padding: '10px 16px',
          borderTop: '1px solid var(--border)',
          backgroundColor: 'var(--surface)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '11px',
          color: 'var(--text-subtle)',
          fontWeight: 600
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <button
              onClick={onClose}
              style={{
                background: 'none',
                border: 'none',
                color: '#2563EB',
                fontWeight: 700,
                cursor: 'pointer',
                padding: 0,
                fontSize: '11px',
                display: 'flex',
                alignItems: 'center',
                gap: '2px'
              }}
            >
              <X size={12} /> Close
            </button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--accent)' }}>
            <Sparkles size={12} />
            <span>Zenexa AI v2.4 Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
