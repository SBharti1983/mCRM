import React, { useState, useEffect } from 'react';
import { Sparkles, Search, Command, ArrowRight, DollarSign, Mail, AlertTriangle, TrendingUp, Calendar, X, CornerDownLeft, Filter, Users, Building, CheckCircle } from 'lucide-react';

export function AICommandPalette({ isOpen, onClose, onSelectLead, setActiveTab }) {
  const [query, setQuery] = useState('');
  const [aiResponse, setAiResponse] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const suggestedCommands = [
    {
      id: 'buyers-5m',
      title: 'Show buyers over $5M budget',
      category: 'AI Buyer Intelligence',
      icon: DollarSign,
      color: '#10B981',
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
      title: 'Create follow-up email for Rohan Verma',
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
    },
    {
      id: 'stalled-deals',
      title: 'Find stalled deals (>24h SLA response alert)',
      category: 'Deal Velocity',
      icon: AlertTriangle,
      color: '#EF4444',
      action: () => {
        setAiResponse({
          title: '⚠️ AI SLA Warning',
          text: '2 luxury deals require immediate agent follow-up to prevent deal decay:',
          items: [
            { name: 'Bel Air Estate ($8.4M)', agent: 'Sarah Jenkins', idle: '28 hours idle' },
            { name: 'Penthouse 12A ($5.25M)', agent: 'Rohan Verma', idle: '24 hours idle' }
          ]
        });
      }
    },
    {
      id: 'forecast-q4',
      title: 'Forecast Q4 projected revenue model',
      category: 'Revenue Intelligence',
      icon: TrendingUp,
      color: '#8B5CF6',
      action: () => {
        setActiveTab('pipeline');
        onClose();
      }
    },
    {
      id: 'schedule-tours',
      title: 'Schedule client site tours for tomorrow',
      category: 'Activity Command',
      icon: Calendar,
      color: '#F59E0B',
      action: () => {
        setActiveTab('activity');
        onClose();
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
    <div style={{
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
    }}>
      <div style={{
        width: '100%',
        maxWidth: '640px',
        backgroundColor: 'var(--surface-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid rgba(37, 99, 235, 0.4)',
        boxShadow: '0 25px 65px -12px rgba(0, 0, 0, 0.7), 0 0 30px rgba(37, 99, 235, 0.2)',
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
          <Sparkles size={20} className="pulse-ai" style={{ color: 'var(--accent)' }} />
          <input
            type="text"
            autoFocus
            placeholder="Ask Zenexa AI or search commands (e.g. 'Show buyers over $5M')..."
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
          <kbd style={{
            backgroundColor: 'var(--surface-card)',
            border: '1px solid var(--border)',
            borderRadius: '6px',
            padding: '2px 8px',
            fontSize: '11px',
            fontWeight: 700,
            color: 'var(--text-muted)'
          }}>
            ESC
          </kbd>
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
            <span>ESC Close</span>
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
