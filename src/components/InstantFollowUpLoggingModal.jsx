import React, { useState } from 'react';
import { PhoneCall, Check, X, Sparkles, Clock, Calendar, CheckCircle } from 'lucide-react';

export function InstantFollowUpLoggingModal({ isOpen, onClose, selectedLead, onSaveFollowUp }) {
  const [selectedOutcomes, setSelectedOutcomes] = useState(['Interested']);
  const [isSaved, setIsSaved] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(4);

  if (!isOpen) return null;

  const leadName = selectedLead ? selectedLead.name : 'Rohan Verma';
  const leadPhone = selectedLead ? selectedLead.phone : '+1 (310) 892-4102';
  const leadAvatar = selectedLead?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80';

  const outcomes = [
    { id: 'Interested', label: '✓ Interested', color: '#10B981', bg: 'rgba(16, 185, 129, 0.12)', border: 'rgba(16, 185, 129, 0.3)' },
    { id: 'Call Back Tomorrow', label: '✓ Call Back Tomorrow', color: '#3B82F6', bg: 'rgba(59, 130, 246, 0.12)', border: 'rgba(59, 130, 246, 0.3)' },
    { id: 'Site Visit Booked', label: '✓ Site Visit Booked', color: '#8B5CF6', bg: 'rgba(139, 92, 246, 0.12)', border: 'rgba(139, 92, 246, 0.3)' },
    { id: 'Proposal Sent', label: '✓ Proposal Sent', color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.12)', border: 'rgba(245, 158, 11, 0.3)' },
    { id: 'Not Interested', label: '✓ Not Interested', color: '#EF4444', bg: 'rgba(239, 68, 68, 0.12)', border: 'rgba(239, 68, 68, 0.3)' },
  ];

  const toggleOutcome = (id) => {
    if (selectedOutcomes.includes(id)) {
      if (selectedOutcomes.length > 1) {
        setSelectedOutcomes(selectedOutcomes.filter(item => item !== id));
      }
    } else {
      setSelectedOutcomes([...selectedOutcomes, id]);
    }
  };

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => {
      if (onSaveFollowUp) {
        onSaveFollowUp({
          leadName,
          outcomes: selectedOutcomes,
          loggedTime: 'Just now'
        });
      }
      setIsSaved(false);
      onClose();
    }, 1000);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 300,
      backgroundColor: 'rgba(15, 23, 42, 0.70)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      animation: 'fadeIn 0.15s ease-out'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '460px',
        backgroundColor: 'var(--surface-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid rgba(16, 185, 129, 0.35)',
        boxShadow: '0 25px 65px -12px rgba(0, 0, 0, 0.6), 0 0 30px rgba(16, 185, 129, 0.15)',
        overflow: 'hidden',
        animation: 'slideUp 0.22s cubic-bezier(0.16, 1, 0.3, 1)'
      }}>
        {/* Header */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border)',
          background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, var(--surface-card) 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ position: 'relative' }}>
              <img
                src={leadAvatar}
                alt={leadName}
                style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #10B981' }}
              />
              <span style={{
                position: 'absolute', bottom: '-2px', right: '-2px',
                width: '14px', height: '14px', borderRadius: '50%',
                backgroundColor: '#10B981', border: '2px solid var(--surface-card)'
              }} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>Call Finished</h3>
                <span className="badge badge-success" style={{ fontSize: '10.5px', fontWeight: 800, padding: '2px 8px' }}>
                  📞 03:42
                </span>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: '2px 0 0 0' }}>
                Instant logging for <strong>{leadName}</strong> ({leadPhone})
              </p>
            </div>
          </div>
          <button onClick={onClose} className="btn btn-ghost" style={{ padding: '6px', height: 'auto' }}>
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            SELECT OUTCOME (<strong style={{ color: '#10B981' }}>SUB-10 SECOND LOGGING</strong>):
          </div>

          {/* 5 One-Tap Outcome Chips */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {outcomes.map((item) => {
              const isSelected = selectedOutcomes.includes(item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => toggleOutcome(item.id)}
                  className="card-hover"
                  style={{
                    padding: '12px 16px',
                    borderRadius: '12px',
                    backgroundColor: isSelected ? item.bg : 'var(--surface)',
                    border: `1.5px solid ${isSelected ? item.color : 'var(--border)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    transition: 'all 0.15s cubic-bezier(0.16, 1, 0.3, 1)',
                    boxShadow: isSelected ? `0 4px 14px ${item.color}25` : 'none'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      backgroundColor: isSelected ? item.color : 'var(--surface-card)',
                      color: isSelected ? '#FFFFFF' : 'var(--text-subtle)',
                      border: isSelected ? 'none' : '1.5px solid var(--border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '12px',
                      fontWeight: 800,
                      transition: 'all 0.15s ease'
                    }}>
                      {isSelected ? <Check size={15} strokeWidth={3} /> : ''}
                    </div>
                    <span style={{ fontSize: '14.5px', fontWeight: 700, color: isSelected ? 'var(--text-main)' : 'var(--text-muted)' }}>
                      {item.label}
                    </span>
                  </div>

                  {isSelected && (
                    <span style={{ fontSize: '11px', fontWeight: 800, color: item.color, backgroundColor: 'var(--surface-card)', padding: '2px 8px', borderRadius: '6px' }}>
                      Active
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Time Efficiency Pill */}
          <div style={{
            padding: '8px 12px',
            borderRadius: '8px',
            backgroundColor: 'var(--surface)',
            border: '1px dashed var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '11.5px',
            color: 'var(--text-muted)'
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Clock size={13} style={{ color: '#10B981' }} /> Logged in: <strong style={{ color: '#10B981' }}>{elapsedTime} seconds</strong>
            </span>
            <span style={{ fontWeight: 600, color: 'var(--accent)' }}>⚡ Zero Typing</span>
          </div>

          {/* Success Toast */}
          {isSaved && (
            <div style={{
              backgroundColor: 'rgba(16, 185, 129, 0.14)',
              color: '#10B981',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              padding: '12px 14px',
              borderRadius: '10px',
              fontSize: '13px',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              animation: 'fadeIn 0.2s ease'
            }}>
              <CheckCircle size={18} /> Logged in {elapsedTime}s! Timeline & CRM updated.
            </div>
          )}

          {/* Big Primary Save Button */}
          {!isSaved && (
            <button
              onClick={handleSave}
              className="btn btn-primary"
              style={{
                width: '100%',
                height: '46px',
                borderRadius: 'var(--radius-md)',
                fontSize: '15px',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                boxShadow: '0 6px 20px rgba(16, 185, 129, 0.4)',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <Check size={20} strokeWidth={2.8} />
              <span>Save (Sub-10s)</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
