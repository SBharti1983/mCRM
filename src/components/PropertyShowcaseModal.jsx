import React, { useState } from 'react';
import { X, Building, Sparkles, Send, Check, ChevronRight } from 'lucide-react';

export function PropertyShowcaseModal({ isOpen, onClose }) {
  const [selectedPropertyIndex, setSelectedPropertyIndex] = useState(0);
  const [isSent, setIsSent] = useState(false);

  if (!isOpen) return null;

  const properties = [
    {
      title: 'Sky Villa Penthouse 12A',
      location: 'Beverly Hills Crest',
      price: '$5,250,000',
      matchScore: '94% Match',
      buyer: 'Rohan Verma',
      specs: '4 Beds • 5.5 Baths • 6,200 sqft',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Miami Oceanfront Villa',
      location: 'Star Island Drive',
      price: '$8,900,000',
      matchScore: '91% Match',
      buyer: 'Priya Sharma',
      specs: '5 Beds • 6 Baths • 7,800 sqft',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Tribeca High Loft 4B',
      location: 'Manhattan, NYC',
      price: '$4,100,000',
      matchScore: '89% Match',
      buyer: 'Marcus Chen',
      specs: '3 Beds • 3.5 Baths • 3,400 sqft',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80'
    }
  ];

  const current = properties[selectedPropertyIndex];

  const handleSendPitch = () => {
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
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
        maxWidth: '520px',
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
          background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.08) 0%, var(--surface-card) 100%)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              backgroundColor: 'rgba(239, 68, 68, 0.14)', color: '#EF4444',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Building size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '17px', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>Property Showcase & AI Pitchbook</h3>
              <p style={{ fontSize: '11.5px', color: 'var(--text-muted)', margin: '2px 0 0 0' }}>1-Click luxury property pitchbook generator</p>
            </div>
          </div>
          <button onClick={onClose} className="btn btn-ghost" style={{ padding: '6px', height: 'auto' }}>
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Hero Property Card */}
          <div style={{ borderRadius: '14px', overflow: 'hidden', border: '1px solid var(--border)', backgroundColor: 'var(--surface)', position: 'relative' }}>
            <div style={{ height: '200px', position: 'relative' }}>
              <img src={current.image} alt={current.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <span className="badge badge-success" style={{ position: 'absolute', top: '12px', left: '12px', fontSize: '11px', fontWeight: 800 }}>
                🟢 {current.matchScore}
              </span>
              <div style={{ position: 'absolute', bottom: '12px', right: '12px', background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)', color: '#FFFFFF', padding: '4px 12px', borderRadius: '8px', fontWeight: 800, fontSize: '15px' }}>
                {current.price}
              </div>
            </div>

            <div style={{ padding: '14px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>🏡 {current.title}</h4>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>📍 {current.location} • {current.specs}</div>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent)', marginTop: '6px' }}>
                Matched with buyer: <strong>{current.buyer}</strong>
              </div>
            </div>
          </div>

          {/* Property Selector Tabs */}
          <div style={{ display: 'flex', gap: '8px' }}>
            {properties.map((p, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedPropertyIndex(idx)}
                style={{
                  flex: 1,
                  padding: '8px',
                  borderRadius: '8px',
                  border: selectedPropertyIndex === idx ? '1px solid #2563EB' : '1px solid var(--border)',
                  backgroundColor: selectedPropertyIndex === idx ? 'rgba(37, 99, 235, 0.1)' : 'var(--surface)',
                  color: selectedPropertyIndex === idx ? '#2563EB' : 'var(--text-main)',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Option {idx + 1}
              </button>
            ))}
          </div>

          {isSent ? (
            <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.12)', color: '#10B981', padding: '12px', borderRadius: '10px', fontWeight: 700, fontSize: '13px', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <Check size={18} /> Pitchbook & Video Tour Sent to {current.buyer}!
            </div>
          ) : (
            <button onClick={handleSendPitch} className="btn btn-primary" style={{ width: '100%', height: '42px', background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)', fontWeight: 700 }}>
              <Send size={16} /> Send Pitchbook & Video Tour to {current.buyer}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
