import React, { useState } from 'react';
import { X, UserPlus, Check, Sparkles, Building, Mail, Phone, DollarSign } from 'lucide-react';

export function AddLeadModal({ isOpen, onClose, onAddLead }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    budget: '$3.5M – $5.0M',
    propertyInterest: 'Sky Villa Penthouse',
    notes: ''
  });
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      if (onAddLead) {
        onAddLead({
          id: Date.now().toString(),
          name: formData.name || 'New Buyer',
          phone: formData.phone || '+1 (555) 019-2834',
          email: formData.email || 'buyer@example.com',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
          intentScore: 92,
          lastContacted: 'Just now',
          property: formData.propertyInterest
        });
      }
      setIsSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 300,
      backgroundColor: 'rgba(15, 23, 42, 0.65)',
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
          background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.06) 0%, var(--surface-card) 100%)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              backgroundColor: 'rgba(16, 185, 129, 0.12)', color: '#10B981',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <UserPlus size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '17px', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>Add New Lead</h3>
              <p style={{ fontSize: '11.5px', color: 'var(--text-muted)', margin: '2px 0 0 0' }}>Instant AI Lead Enrichment & Scoring</p>
            </div>
          </div>
          <button onClick={onClose} className="btn btn-ghost" style={{ padding: '6px', height: 'auto' }}>
            <X size={18} />
          </button>
        </div>

        {isSuccess ? (
          <div style={{ padding: '40px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '54px', height: '54px', borderRadius: '50%', backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Check size={28} />
            </div>
            <h4 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>Lead Successfully Added!</h4>
            <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', margin: 0 }}>AI intent score calculated at <strong>92% Match</strong>.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-subtle)', marginBottom: '4px', display: 'block' }}>FULL NAME</label>
              <input
                type="text"
                required
                placeholder="e.g. Ananya Roy"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', backgroundColor: 'var(--surface)', color: 'var(--text-main)', fontSize: '13.5px' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-subtle)', marginBottom: '4px', display: 'block' }}>PHONE</label>
                <input
                  type="text"
                  placeholder="+1 (555) 019-2834"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', backgroundColor: 'var(--surface)', color: 'var(--text-main)', fontSize: '13.5px' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-subtle)', marginBottom: '4px', display: 'block' }}>BUDGET</label>
                <input
                  type="text"
                  placeholder="$3.5M – $5.0M"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', backgroundColor: 'var(--surface)', color: 'var(--text-main)', fontSize: '13.5px' }}
                />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-subtle)', marginBottom: '4px', display: 'block' }}>PROPERTY INTEREST</label>
              <select
                value={formData.propertyInterest}
                onChange={(e) => setFormData({ ...formData, propertyInterest: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', backgroundColor: 'var(--surface)', color: 'var(--text-main)', fontSize: '13.5px' }}
              >
                <option value="Sky Villa Penthouse">Sky Villa Penthouse 12A</option>
                <option value="Miami Oceanfront Villa">Miami Oceanfront Villa</option>
                <option value="Tribeca High Loft">Tribeca High Loft</option>
                <option value="Beverly Hills Estate">Beverly Hills Crest Estate</option>
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '10px', gap: '10px' }}>
              <button type="button" onClick={onClose} className="btn btn-secondary" style={{ flex: 1, height: '40px' }}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" style={{ flex: 1, height: '40px', background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)', fontWeight: 700 }}>
                <Sparkles size={16} />
                <span>Save Lead</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
