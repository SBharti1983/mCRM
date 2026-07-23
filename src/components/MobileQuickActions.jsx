import React, { useState } from 'react';
import { X, Phone, MessageSquare, Calendar, Edit3, CheckCircle, Sparkles } from 'lucide-react';

export function MobileQuickActions({ isOpen, onClose, selectedLead, onOpenInstantLogging }) {
  const [activeAction, setActiveAction] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  if (!isOpen) return null;

  const leadName = selectedLead ? selectedLead.name : 'Rohan Verma';
  const leadPhone = selectedLead ? selectedLead.phone : '+1 (310) 892-4102';

  const handleActionClick = (actionName) => {
    if (actionName === 'Phone Call' && onOpenInstantLogging) {
      onClose();
      onOpenInstantLogging();
      return;
    }
    setActiveAction(actionName);
    setToastMessage(`Executed 1-tap ${actionName} for ${leadName}`);
    setTimeout(() => {
      setActiveAction(null);
      setToastMessage('');
      onClose();
    }, 1800);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.6)',
      backdropFilter: 'blur(8px)',
      zIndex: 200,
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'center'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '480px',
        backgroundColor: 'var(--surface-card)',
        borderTopLeftRadius: '24px',
        borderTopRightRadius: '24px',
        padding: 'var(--space-6)',
        boxShadow: '0 -10px 40px rgba(0, 0, 0, 0.3)',
        animation: 'slideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
      }}>
        {/* Handle pill */}
        <div style={{ width: '40px', height: '4px', backgroundColor: 'var(--border)', borderRadius: '2px', margin: '0 auto 16px auto' }}></div>

        {/* Sheet Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-main)' }}>Quick Actions Sheet</h3>
            <p className="caption-text">Target: <strong>{leadName}</strong> ({leadPhone})</p>
          </div>
          <button onClick={onClose} className="btn btn-ghost" style={{ width: '36px', height: '36px', padding: 0 }}>
            <X size={20} />
          </button>
        </div>

        {/* Confirmation Toast */}
        {toastMessage && (
          <div style={{
            backgroundColor: 'var(--success-bg)',
            color: 'var(--success)',
            padding: '12px var(--space-4)',
            borderRadius: 'var(--radius-md)',
            fontSize: '13px',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: 'var(--space-4)'
          }}>
            <CheckCircle size={16} />
            {toastMessage}
          </div>
        )}

        {/* 4 Large 1-Tap Action Tiles (As specified in User Image) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'var(--space-4)',
          marginBottom: 'var(--space-6)'
        }}>
          {/* Tile 1: Call */}
          <button
            onClick={() => handleActionClick('Phone Call')}
            style={{
              height: '90px',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            <Phone size={24} style={{ color: 'var(--accent)' }} />
            <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-main)' }}>Call</span>
          </button>

          {/* Tile 2: WhatsApp */}
          <button
            onClick={() => handleActionClick('WhatsApp Pitch')}
            style={{
              height: '90px',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            <MessageSquare size={24} style={{ color: 'var(--success)' }} />
            <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-main)' }}>WhatsApp</span>
          </button>

          {/* Tile 3: Schedule visit */}
          <button
            onClick={() => handleActionClick('Schedule Visit')}
            style={{
              height: '90px',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            <Calendar size={24} style={{ color: 'var(--accent)' }} />
            <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-main)' }}>Schedule visit</span>
          </button>

          {/* Tile 4: Add note */}
          <button
            onClick={() => handleActionClick('Field Note')}
            style={{
              height: '90px',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            <Edit3 size={24} style={{ color: 'var(--accent)' }} />
            <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-main)' }}>Add note</span>
          </button>
        </div>

        {/* Cancel Button */}
        <button
          onClick={onClose}
          className="btn btn-secondary"
          style={{ width: '100%', height: '44px', borderRadius: 'var(--radius-md)' }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
