import React, { useState } from 'react';
import { X, CalendarDays, Clock, Check, Sparkles, User } from 'lucide-react';

export function ScheduleMeetingModal({ isOpen, onClose }) {
  const [meetingType, setMeetingType] = useState('Site Visit');
  const [selectedTime, setSelectedTime] = useState('11:00 AM');
  const [clientName, setClientName] = useState('Aarav Mehta');
  const [isConfirmed, setIsConfirmed] = useState(false);

  if (!isOpen) return null;

  const timeSlots = ['09:30 AM', '11:00 AM', '02:00 PM', '04:30 PM'];

  const handleConfirm = (e) => {
    e.preventDefault();
    setIsConfirmed(true);
    setTimeout(() => {
      setIsConfirmed(false);
      onClose();
    }, 1200);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 300,
      backgroundColor: 'rgba(15, 23, 42, 0.7)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '480px',
        backgroundColor: 'var(--surface-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border)',
        boxShadow: 'var(--shadow-level-2)',
        overflow: 'hidden',
        animation: 'slideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
      }}>
        {/* Header */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.08) 0%, var(--surface-card) 100%)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              backgroundColor: 'rgba(99, 102, 241, 0.14)', color: '#6366F1',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <CalendarDays size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '17px', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>Schedule Client Meeting</h3>
              <p style={{ fontSize: '11.5px', color: 'var(--text-muted)', margin: '2px 0 0 0' }}>1-Tap Calendar Invite & Auto-SMS Reminder</p>
            </div>
          </div>
          <button onClick={onClose} className="btn btn-ghost" style={{ padding: '6px', height: 'auto' }}>
            <X size={18} />
          </button>
        </div>

        {isConfirmed ? (
          <div style={{ padding: '40px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '54px', height: '54px', borderRadius: '50%', backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Check size={28} />
            </div>
            <h4 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>Meeting Scheduled & Sent!</h4>
            <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', margin: 0 }}>Calendar invite & WhatsApp confirmation sent to <strong>{clientName}</strong>.</p>
          </div>
        ) : (
          <form onSubmit={handleConfirm} style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-subtle)', marginBottom: '4px', display: 'block' }}>SELECT CLIENT</label>
              <select
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                style={{ width: '100%', padding: '10px 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', backgroundColor: 'var(--surface)', color: 'var(--text-main)', fontSize: '13.5px' }}
              >
                <option value="Aarav Mehta">Aarav Mehta (Sky Villa Penthouse)</option>
                <option value="Priya Sharma">Priya Sharma (Miami Oceanfront)</option>
                <option value="Marcus Chen">Marcus Chen (Tribeca Loft)</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-subtle)', marginBottom: '4px', display: 'block' }}>MEETING TYPE</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                {['Site Visit', 'Video Call', 'In-Person'].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setMeetingType(type)}
                    style={{
                      padding: '8px',
                      borderRadius: '8px',
                      border: meetingType === type ? '1px solid #6366F1' : '1px solid var(--border)',
                      backgroundColor: meetingType === type ? 'rgba(99, 102, 241, 0.12)' : 'var(--surface)',
                      color: meetingType === type ? '#6366F1' : 'var(--text-main)',
                      fontSize: '12px',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-subtle)', marginBottom: '4px', display: 'block' }}>AVAILABLE TODAY TIME SLOTS</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setSelectedTime(time)}
                    style={{
                      padding: '8px 4px',
                      borderRadius: '8px',
                      border: selectedTime === time ? '1px solid #6366F1' : '1px solid var(--border)',
                      backgroundColor: selectedTime === time ? '#6366F1' : 'var(--surface)',
                      color: selectedTime === time ? '#FFFFFF' : 'var(--text-main)',
                      fontSize: '11.5px',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '10px', gap: '10px' }}>
              <button type="button" onClick={onClose} className="btn btn-secondary" style={{ flex: 1, height: '40px' }}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" style={{ flex: 1, height: '40px', background: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)', fontWeight: 700 }}>
                <Sparkles size={16} />
                <span>Confirm & Send Invite</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
