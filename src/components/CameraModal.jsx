import React, { useState } from 'react';
import { X, Camera, Sparkles, Check, RefreshCw, Upload, Image as ImageIcon } from 'lucide-react';

export function CameraModal({ isOpen, onClose }) {
  const [capturedImage, setCapturedImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState(null);

  if (!isOpen) return null;

  const samplePhotos = [
    { title: 'Penthouse Living Room View', tag: 'Luxury Terrace & Panoramic Horizon', src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80' },
    { title: 'Oceanfront Pool Deck', tag: 'Infinity Pool & Sun Deck', src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80' },
    { title: 'Site Inspection Document', tag: 'Structural Certification Signed', src: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80' }
  ];

  const handleCapture = (photo) => {
    setCapturedImage(photo);
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setAiAnalysis({
        title: photo.title,
        tags: [photo.tag, '98% High Intent Match', 'Auto-synced to CRM Vault'],
        suggestedLead: 'Aarav Mehta (Sky Villa)'
      });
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
          background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.08) 0%, var(--surface-card) 100%)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              backgroundColor: 'rgba(245, 158, 11, 0.14)', color: '#F59E0B',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Camera size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '17px', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>Site Camera & Document Scanner</h3>
              <p style={{ fontSize: '11.5px', color: 'var(--text-muted)', margin: '2px 0 0 0' }}>Capture site visit photos & auto-tag with AI</p>
            </div>
          </div>
          <button onClick={onClose} className="btn btn-ghost" style={{ padding: '6px', height: 'auto' }}>
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {!capturedImage ? (
            <>
              {/* Simulated Live Viewfinder */}
              <div style={{
                height: '240px',
                borderRadius: '16px',
                backgroundColor: '#0F172A',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px dashed rgba(245, 158, 11, 0.4)'
              }}>
                <div style={{ textAlign: 'center', color: '#94A3B8' }}>
                  <Camera size={44} style={{ color: '#F59E0B', marginBottom: '8px' }} />
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#F8FAFC' }}>Live Viewfinder Active</div>
                  <div style={{ fontSize: '12px', marginTop: '2px' }}>Click a sample snapshot below to simulate instant capture</div>
                </div>

                <span className="badge badge-accent" style={{ position: 'absolute', top: '12px', left: '12px', fontSize: '10.5px', fontWeight: 700 }}>
                  ● LIVE CAMERA 4K
                </span>
              </div>

              {/* Sample Snapshots */}
              <div>
                <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-subtle)', marginBottom: '8px' }}>SNAP SITE PHOTO OR DOCUMENT:</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                  {samplePhotos.map((item, idx) => (
                    <div
                      key={idx}
                      onClick={() => handleCapture(item)}
                      className="card-hover"
                      style={{
                        borderRadius: '10px',
                        overflow: 'hidden',
                        border: '1px solid var(--border)',
                        cursor: 'pointer',
                        backgroundColor: 'var(--surface)'
                      }}
                    >
                      <img src={item.src} alt={item.title} style={{ width: '100%', height: '70px', objectFit: 'cover' }} />
                      <div style={{ padding: '6px', fontSize: '11px', fontWeight: 700, color: 'var(--text-main)', textAlign: 'center' }}>
                        {item.title}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ height: '220px', borderRadius: '14px', overflow: 'hidden', position: 'relative' }}>
                <img src={capturedImage.src} alt={capturedImage.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                {isAnalyzing && (
                  <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(4px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px', color: '#FFFFFF' }}>
                    <Sparkles size={28} className="pulse-ai" style={{ color: '#F59E0B' }} />
                    <div style={{ fontSize: '14px', fontWeight: 700 }}>AI Vision Analyzing Photo...</div>
                  </div>
                )}
              </div>

              {aiAnalysis && (
                <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.25)', padding: '12px 14px', borderRadius: '10px' }}>
                  <div style={{ fontSize: '13.5px', fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                    <Sparkles size={16} style={{ color: '#10B981' }} />
                    <span>AI Vision Tagged: {aiAnalysis.title}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '6px' }}>
                    {aiAnalysis.tags.map((tag, i) => (
                      <span key={i} className="badge badge-success" style={{ fontSize: '10.5px', fontWeight: 700 }}>
                        ✓ {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={() => { setCapturedImage(null); setAiAnalysis(null); }} className="btn btn-secondary" style={{ flex: 1, height: '40px' }}>
                  <RefreshCw size={15} /> Retake
                </button>
                <button onClick={onClose} className="btn btn-primary" style={{ flex: 1, height: '40px', background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)', fontWeight: 700 }}>
                  <Check size={16} /> Save to Lead Vault
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
